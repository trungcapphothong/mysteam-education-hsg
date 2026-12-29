#include <cstdio>
#include <fstream>
#include <iostream>
#include <numeric>
#include <string>

using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    if (ifstream("BAI1.INP").good()) {
        freopen("BAI1.INP", "r", stdin);
        freopen("BAI1.OUT", "w", stdout);
    }

    int t;
    if (!(cin >> t)) return 0;
    while (t--) {
        string s;
        cin >> s;
        int cnt[26] = {0};
        for (char c : s) cnt[c - 'a']++;
        int pal_len = 0;
        bool has_odd = false;
        int g = 0;
        for (int i = 0; i < 26; ++i) {
            if (cnt[i] > 0) {
                pal_len += (cnt[i] / 2) * 2;
                if (cnt[i] & 1) has_odd = true;
                g = gcd(g, cnt[i]);
            }
        }
        if (has_odd) pal_len++;
        cout << pal_len << ' ' << g << '\n';
    }
    return 0;
}
