#include <algorithm>
#include <cstdio>
#include <fstream>
#include <iostream>
#include <utility>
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
    if (!(cin >> n)) return 0;
    vector<pair<long long, long long>> iv(n);
    for (int i = 0; i < n; ++i) {
        long long s, e;
        cin >> s >> e;
        iv[i] = {e, s};
    }

    sort(iv.begin(), iv.end());
    int ans = 0;
    long long last_end = -1;
    for (const auto& p : iv) {
        if (p.second >= last_end) {
            ++ans;
            last_end = p.first;
        }
    }

    cout << ans << '\n';
    return 0;
}
