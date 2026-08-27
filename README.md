# Student Management Portal - SVPEC

A simple HTML, CSS and JavaScript web application for demonstrating
Continuous Integration using GitHub and Jenkins.

## Files

- index.html - animated college-themed home page
- students.html - displays student records
- add-student.html - adds student records
- style.css - common styling and animations
- script.js - student management logic using localStorage
- images/college-logo.png - college logo

## Jenkins demonstration

The project can be connected to GitHub and configured with Jenkins
using Poll SCM.

Example Poll SCM schedule:

H/5 * * * *

This makes Jenkins check the Git repository approximately every
five minutes. A build is started when Jenkins detects a relevant
source-code change.

## Build step example

Use a shell build step such as:

set -e

echo "Starting Website CI Build..."
echo "Checking project files..."
ls -la

test -f index.html
test -f students.html
test -f add-student.html
test -f style.css
test -f script.js
test -f images/college-logo.png

echo "Website CI Build completed successfully."
