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
    vector<long long> xs(n);
    for (int i = 0; i < n; ++i) cin >> xs[i];
    sort(xs.begin(), xs.end());

    long long lo = 0, hi = xs.back() - xs.front(), ans = 0;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        int placed = 1;
        long long last = xs[0];
        for (int i = 1; i < n; ++i) {
            if (xs[i] - last >= mid) {
                ++placed;
                last = xs[i];
                if (placed == k) break;
            }
        }
        if (placed >= k) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }

    cout << ans << '\n';
    return 0;
}
