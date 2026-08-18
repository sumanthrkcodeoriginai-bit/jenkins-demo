#!/bin/bash

echo "Running Jenkins test..."

if [ -f index.html ]; then
    echo "TEST PASSED: index.html exists"
    exit 0
else
    echo "TEST FAILED: index.html does not exist"
    exit 1
fi
