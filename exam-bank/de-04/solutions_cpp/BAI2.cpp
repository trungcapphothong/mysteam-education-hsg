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

    int n;
    long long s;
    if (!(cin >> n >> s)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; ++i) cin >> a[i];

    int min_len = n + 1;
    long long cur = 0;
    int l = 0;
    for (int r = 0; r < n; ++r) {
        cur += a[r];
        while (cur >= s) {
            min_len = min(min_len, r - l + 1);
            cur -= a[l++];
        }
    }
    if (min_len == n + 1) min_len = 0;

    long long cnt_le = 0;
    cur = 0;
    l = 0;
    for (int r = 0; r < n; ++r) {
        cur += a[r];
        while (cur > s) cur -= a[l++];
        cnt_le += (r - l + 1);
    }

    cout << min_len << ' ' << cnt_le << '\n';
    return 0;
}
