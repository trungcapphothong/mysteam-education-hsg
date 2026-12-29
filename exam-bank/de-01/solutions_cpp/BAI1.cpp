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

    if (ifstream("BAI1.INP").good()) {
        freopen("BAI1.INP", "r", stdin);
        freopen("BAI1.OUT", "w", stdout);
    }

    int q;
    if (!(cin >> q)) return 0;
    vector<pair<int, int>> queries(q);
    int max_r = 1;
    for (int i = 0; i < q; ++i) {
        cin >> queries[i].first >> queries[i].second;
        max_r = max(max_r, queries[i].second);
    }

    int limit = max(max_r, 60);
    vector<unsigned char> is_prime(limit + 1, 1);
    is_prime[0] = is_prime[1] = 0;
    for (int p = 2; 1LL * p * p <= limit; ++p) {
        if (is_prime[p]) {
            for (int j = p * p; j <= limit; j += p) is_prime[j] = 0;
        }
    }

    vector<int> dsum(max_r + 1, 0), pref(max_r + 1, 0);
    for (int i = 1; i <= max_r; ++i) {
        dsum[i] = dsum[i / 10] + (i % 10);
        pref[i] = pref[i - 1] + (is_prime[i] && is_prime[dsum[i]] ? 1 : 0);
    }

    for (const auto& qr : queries) {
        cout << (pref[qr.second] - pref[qr.first - 1]) << '\n';
    }
    return 0;
}
