#include <algorithm>
#include <cstdio>
#include <fstream>
#include <iostream>
#include <vector>

using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    if (ifstream("BAI2.INP").good()) {
        freopen("BAI2.INP", "r", stdin);
        freopen("BAI2.OUT", "w", stdout);
    }

    int n, k;
    if (!(cin >> n >> k)) return 0;
    vector<long long> a(n);
    long long lo = 0, hi = 0;
    for (int i = 0; i < n; ++i) {
        cin >> a[i];
        lo = max(lo, a[i]);
        hi += a[i];
    }

    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        int segs = 1;
        long long cur = 0;
        for (long long x : a) {
            if (cur + x > mid) {
                ++segs;
                cur = x;
                if (segs > k) break;
            } else {
                cur += x;
            }
        }
        if (segs <= k) hi = mid;
        else lo = mid + 1;
    }

    cout << lo << '\n';
    return 0;
}
