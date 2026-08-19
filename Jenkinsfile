pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out source code...'
            }
        }

        stage('Build') {
            steps {
                echo 'Starting application build...'
                sh 'chmod +x appbuild'
                sh './appbuild'
            }
        }

        stage('Test') {
            steps {
                echo 'Running application tests...'
                sh 'chmod +x test.sh'
                sh './test.sh'
            }
        }

        stage('Application Check') {
            steps {
                echo 'Checking app.js...'
                sh 'test -f app.js'
                echo 'app.js exists'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deployment stage completed'
            }
        }
    }
}
