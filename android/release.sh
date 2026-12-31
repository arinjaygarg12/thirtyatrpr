#!/bin/bash
# Put a new version of the app out. First raise versionCode and versionName in app/build.gradle.kts, then:
#   bash android/release.sh "What is new, in one line"
# It builds the signed APK (android/THIRTY-at-RPR-<version>.apk, not in git) and writes public/app/latest.json, which only names the version.
# Then deploy the site, open /app-access and choose that file there: it goes into the database, where only people who sign in and are allowed can get it.
# Never put the APK on GitHub or on the site: both are public, and that would skip the sign-in.
set -e; cd "$(dirname "$0")"; NEWS="$1"; [ -n "$NEWS" ] || { echo "Say what is new"; exit 1; }
[ -f signing/thirty.jks ] || { echo "The signing key is missing: phones would refuse this update"; exit 1; }
gradle -q assembleRelease; M=app/build/outputs/apk/release/output-metadata.json; mkdir -p ../public/app
NEWS="$NEWS" python3 - "$M" <<'P'
import json, os, sys, shutil, hashlib
e = json.load(open(sys.argv[1]))['elements'][0]; name = e['versionName']; apk = 'THIRTY-at-RPR-%s.apk' % name
if json.load(open(sys.argv[1]))['applicationId'] != 'com.thirtyatrpr.app': raise SystemExit('This is a test copy, not the app')
shutil.copy('app/build/outputs/apk/release/app-release.apk', apk); b = open(apk, 'rb').read()
json.dump({'code': e['versionCode'], 'name': name, 'url': 'https://thirtyatrpr.web.app/download-draft-1', 'news': os.environ['NEWS'], 'size': len(b), 'sha': hashlib.sha256(b).hexdigest()}, open('../public/app/latest.json', 'w'))
print('Built android/' + apk + '. Deploy the site, then choose this file on https://thirtyatrpr.web.app/app-access')
P
