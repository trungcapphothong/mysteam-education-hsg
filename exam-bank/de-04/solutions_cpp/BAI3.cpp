#include <bitset>
#include <cstdio>
#include <fstream>
#include <iostream>
#include <vector>

using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    if (ifstream("BAI3.INP").good()) {
        freopen("BAI3.INP", "r", stdin);
        freopen("BAI3.OUT", "w", stdout);
    }

    int n;
    if (!(cin >> n)) return 0;
    vector<int> a(n);
    int total = 0;
    for (int i = 0; i < n; ++i) {
        cin >> a[i];
        total += a[i];
    }

    int half = total / 2;
    bitset<25005> dp;
    dp[0] = 1;
    for (int x : a) dp |= (dp << x);

    int best = 0;
    for (int s = half; s >= 0; --s) {
        if (dp[s]) {
            best = s;
            break;
        }
    }

    cout << (total - 2 * best) << ' ' << best << '\n';
    return 0;
}
