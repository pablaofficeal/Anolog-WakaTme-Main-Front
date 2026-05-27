import subprocess


print("Starting release process...")

subprocess.run(["git", "checkout", "V5"])

subprocess.run(["sleep", "2"])

print("Merging main into V5...")

subprocess.run(["sleep", "2"])

subprocess.run(["git", "merge", "main"])

subprocess.run(["sleep", "2"])

print("Pushing V5...")

subprocess.run(["git", "push"])

print("Checking out main...")

subprocess.run(["sleep", "2"])

subprocess.run(["git", "checkout", "main"])

print("Release process completed.")