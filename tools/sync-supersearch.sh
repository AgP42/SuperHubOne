#!/usr/bin/env bash
# Copy SuperSearch's shared search (engine, date reading, screen, native reader) into SuperHubOne.
# SuperSearch (../SuperSearch) is the source: change it there, then run this.
set -euo pipefail
here="$(cd "$(dirname "$0")/.." && pwd)"
src="$here/../SuperSearch"
mkdir -p "$here/src/supersearch"
for f in dates.ts engine.ts SearchScreen.tsx; do
  { echo "// Copied from SuperSearch/src/$f by tools/sync-supersearch.sh: edit it there."; cat "$src/src/$f"; } > "$here/src/supersearch/$f"
done
java="$here/android/app/src/main/java/com/dashboard"
# own package, and its own private folder so SuperHubOne and SuperSearch never write one index
sed -e 's/^package com\.supersearch;/package com.dashboard;/' \
    -e 's/new File(getReactApplicationContext().getFilesDir(), "supersearch")/new File(getReactApplicationContext().getFilesDir(), "superhubone-search")/' \
    "$src/android/app/src/main/java/com/supersearch/SuperSearchModule.java" > "$java/SuperSearchModule.java"
grep -q superhubone-search "$java/SuperSearchModule.java"
# DashboardPackage registers SuperSearchModule beside DashboardNativeModule (the plugin build
# lists only one ReactPackage per plugin, so SuperSearch has no package of its own here).
grep -q "new SuperSearchModule" "$java/DashboardPackage.java"
echo "synced from $src"
