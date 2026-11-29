// =====================================================================
// PROJECT PIPELINE (frontend)
// Trigger : GitHub webhook on every push to the frontend repo
// Steps   : build Docker image -> run Cypress E2E tests against it
//           -> push to Nexus with version tag
//           -> start the frontend-config pipeline with the new tag
// Notify  : Telegram on success / failure
// =====================================================================
pipeline {
    agent any

    // Runs when GitHub calls http://34.55.173.61:8080/github-webhook/
    triggers { githubPush() }

    options {
        disableConcurrentBuilds()
        buildDiscarder(logRotator(numToKeepStr: '20'))
    }

    environment {
        APP_NAME   = 'frontend'
        REGISTRY   = '34.55.173.61:8082'          // Nexus Docker registry (plain HTTP, no domain)
        IMAGE      = "${REGISTRY}/${APP_NAME}"
        VERSION    = "1.0.${BUILD_NUMBER}"            // version tag, never "latest"
        CONFIG_JOB = 'frontend-config'                // name of the config pipeline in Jenkins
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build --build-arg APP_VERSION=$VERSION -t $IMAGE:$VERSION .'
            }
        }

        stage('E2E Tests (Cypress)') {
            // Starts the image we just built on a private Docker network and runs
            // the Cypress tests against it. If a test fails, nothing is pushed or deployed.
            steps {
                sh '''
                    NET=e2e-$BUILD_NUMBER
                    docker network create $NET

                    docker run -d --name app-$BUILD_NUMBER --network $NET $IMAGE:$VERSION

                    # wait up to 60 s for the app to answer
                    for i in $(seq 1 30); do
                        docker exec app-$BUILD_NUMBER wget -qO- http://localhost:3000 > /dev/null 2>&1 && break
                        sleep 2
                    done

                    docker build -f Dockerfile.cypress -t cypress-e2e:$BUILD_NUMBER .
                    docker run --name cy-$BUILD_NUMBER --network $NET \
                        -e CYPRESS_BASE_URL=http://app-$BUILD_NUMBER:3000 \
                        cypress-e2e:$BUILD_NUMBER
                '''
            }
            post {
                always {
                    // keep screenshots of failed tests, then clean everything up
                    sh '''
                        rm -rf cypress-screenshots
                        docker cp cy-$BUILD_NUMBER:/e2e/cypress/screenshots ./cypress-screenshots || true
                        docker rm -f cy-$BUILD_NUMBER app-$BUILD_NUMBER || true
                        docker network rm e2e-$BUILD_NUMBER || true
                        docker rmi cypress-e2e:$BUILD_NUMBER || true
                    '''
                    archiveArtifacts artifacts: 'cypress-screenshots/**', allowEmptyArchive: true
                }
            }
        }

        stage('Push to Nexus') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'nexus-creds',
                                                  usernameVariable: 'NEXUS_USER',
                                                  passwordVariable: 'NEXUS_PASS')]) {
                    sh '''
                        echo "$NEXUS_PASS" | docker login "$REGISTRY" -u "$NEXUS_USER" --password-stdin
                        docker push "$IMAGE:$VERSION"
                        docker logout "$REGISTRY"
                    '''
                }
            }
        }

        stage('Update Config Repo') {
            steps {
                // Starts the second pipeline, which writes the new tag into frontend-config
                build job: env.CONFIG_JOB,
                      parameters: [string(name: 'IMAGE_TAG', value: env.VERSION)],
                      wait: true
            }
        }
    }

    post {
        success { script { notifyTelegram('✅ SUCCESS') } }
        failure { script { notifyTelegram('❌ FAILED') } }
        always  { sh 'docker rmi "$IMAGE:$VERSION" || true' }   // keep the Jenkins disk clean
    }
}

// Sends a message to your Telegram group/chat.
// Needs two "Secret text" credentials in Jenkins: telegram-bot-token, telegram-chat-id
def notifyTelegram(String status) {
    withCredentials([string(credentialsId: 'telegram-bot-token', variable: 'TG_TOKEN'),
                     string(credentialsId: 'telegram-chat-id',   variable: 'TG_CHAT')]) {
        withEnv(["TG_TEXT=${status}\nJob: ${env.JOB_NAME} #${env.BUILD_NUMBER}\nImage: ${env.IMAGE}:${env.VERSION}\n${env.BUILD_URL}"]) {
            sh '''
                curl -s -X POST "https://api.telegram.org/bot${TG_TOKEN}/sendMessage" \
                     --data-urlencode "chat_id=${TG_CHAT}" \
                     --data-urlencode "text=${TG_TEXT}" > /dev/null
            '''
        }
    }
}
