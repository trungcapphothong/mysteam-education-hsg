#include <cstdio>
#include <fstream>
#include <iostream>
#include <string>
#include <vector>

using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    if (ifstream("BAI5.INP").good()) {
        freopen("BAI5.INP", "r", stdin);
        freopen("BAI5.OUT", "w", stdout);
    }

    string text, pat;
    if (!(cin >> text >> pat)) return 0;
    int n = (int)text.size(), m = (int)pat.size();

    vector<int> pi(m, 0);
    for (int i = 1, j = 0; i < m; ++i) {
        while (j > 0 && pat[i] != pat[j]) j = pi[j - 1];
        if (pat[i] == pat[j]) pi[i] = ++j;
    }

    int cnt = 0, first_pos = -1, last_pos = -1;
    for (int i = 0, j = 0; i < n; ++i) {
        while (j > 0 && text[i] != pat[j]) j = pi[j - 1];
        if (text[i] == pat[j]) {
            ++j;
            if (j == m) {
                int pos = i - m + 2;
                ++cnt;
                if (first_pos == -1) first_pos = pos;
                last_pos = pos;
                j = pi[j - 1];
            }
        }
    }

    cout << cnt << ' ' << first_pos << ' ' << last_pos << '\n';
    return 0;
}
