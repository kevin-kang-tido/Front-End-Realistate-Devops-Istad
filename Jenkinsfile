// =====================================================================
// PROJECT PIPELINE (frontend)
// Trigger : GitHub webhook on every push to the frontend repo
// Steps   : build Docker image -> push to Nexus with version tag
//           -> start the frontend-config pipeline with the new tag
// Notify  : Telegram on success / failure
// =====================================================================
pipeline {
    agent any

    // Runs when GitHub calls https://jenkins.example.com/github-webhook/
    triggers { githubPush() }

    options {
        disableConcurrentBuilds()
        buildDiscarder(logRotator(numToKeepStr: '20'))
    }

    environment {
        APP_NAME   = 'frontend'
        REGISTRY   = 'registry.example.com'          // Nexus Docker registry (behind NGINX + HTTPS)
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
