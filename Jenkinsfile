pipeline {
  agent any

  environment {
    REGISTRY = "docker.io/nginx"
  }

  stages {
    stage('Detect Changes') {
      steps {
        script {
          CHANGED_FILES = sh(
            script: "git diff --name-only HEAD~1",
            returnStdout: true
          ).trim()
        }
      }
    }

    stage('Build & Push User Service') {
      when {
        expression { CHANGED_FILES.contains("user-service") }
      }
      steps {
        sh """
        docker build -t $REGISTRY/user-service:${BUILD_NUMBER} services/user-service
        docker push $REGISTRY/user-service:${BUILD_NUMBER}
        """
      }
    }

    stage('Build & Push Order Service') {
      when {
        expression { CHANGED_FILES.contains("order-service") }
      }
      steps {
        sh """
        docker build -t $REGISTRY/order-service:${BUILD_NUMBER} services/order-service
        docker push $REGISTRY/order-service:${BUILD_NUMBER}
        """
      }
    }

    stage('Build & Push Payment Service') {
      when {
        expression { CHANGED_FILES.contains("payment-service") }
      }
      steps {
        sh """
        docker build -t $REGISTRY/payment-service:${BUILD_NUMBER} services/payment-service
        docker push $REGISTRY/payment-service:${BUILD_NUMBER}
        """
      }
    }
  }
}