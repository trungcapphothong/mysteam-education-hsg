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
    vector<long long> freq(k, 0);
    vector<int> first_pos(k, -1);
    freq[0] = 1;
    first_pos[0] = 0;

    long long pref = 0;
    long long cnt = 0;
    int max_len = 0;
    for (int i = 1; i <= n; ++i) {
        long long x;
        cin >> x;
        pref = ((pref + x) % k + k) % k;
        cnt += freq[pref];
        freq[pref]++;
        if (first_pos[pref] != -1) {
            max_len = max(max_len, i - first_pos[pref]);
        } else {
            first_pos[pref] = i;
        }
    }

    cout << cnt << ' ' << max_len << '\n';
    return 0;
}
