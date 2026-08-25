pipeline {
    agent any
    tools {
        nodejs 'Node20'
    }
    environment {
        DOCKER_REGISTRY = 'crpi-5mt3q7j246hdfcod.cn-guangzhou.personal.cr.aliyuncs.com/springboot-custer'
        DOCKER_CRED = 'docker-repo-cred'
        IMAGE_NAME = 'medical-vue'   // 修改这里
        IMAGE_TAG = "${env.BUILD_NUMBER}"
        SSH_DEPLOY_ID = 'deploy-server'
    }
    stages {
        stage('打印node版本'){
            steps{
                sh '''
node -v
npm -v
'''
            }
        }

        stage('npm安装依赖&打包') {
            steps {
                sh '''
export NODE_OPTIONS="--max-old-space-size=1024"
npm config set registry https://registry.npmmirror.com
npm install
npm run build
'''
            }
        }

        stage('构建推送Nginx镜像') {
            steps {
                withCredentials([usernamePassword(credentialsId: "${DOCKER_CRED}", passwordVariable: 'DOCKER_PWD', usernameVariable: 'DOCKER_USER')]) {
                    sh '''
docker login ${DOCKER_REGISTRY} -u ${DOCKER_USER} -p ${DOCKER_PWD}
docker build -t ${DOCKER_REGISTRY}/${IMAGE_NAME}:${IMAGE_TAG} .
docker push ${DOCKER_REGISTRY}/${IMAGE_NAME}:${IMAGE_TAG}
docker logout
'''
                }
            }
        }

        stage('SSH远程部署Nginx前端') {
            steps {
                sshPublisher(publishers: [sshPublisherDesc(
                            configName: "${SSH_DEPLOY_ID}",
                            transfers: [sshTransfer(
                                    sourceFiles: '',
                                    execCommand: '''
docker rm -f medical-vue-nginx
docker pull ${DOCKER_REGISTRY}/medical-vue:${BUILD_NUMBER}
# 前端宿主机端口继续使用8082，安全组放行8082
docker run -d --name medical-vue-nginx -p 8082:80 ${DOCKER_REGISTRY}/medical-vue:${BUILD_NUMBER}
'''
                                )]
                        )])
            }
        }
    }
}