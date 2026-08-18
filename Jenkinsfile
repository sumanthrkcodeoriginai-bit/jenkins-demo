pipeline {

    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Getting project code...'
            }
        }

        stage('Build') {
            steps {
                echo 'Building the project...'
            }
        }

        stage('Test') {
            steps {
                sh './test.sh'
            }
        }

        stage('Success') {
            steps {
                echo 'Jenkins pipeline completed successfully!'
            }
        }
    }
}
