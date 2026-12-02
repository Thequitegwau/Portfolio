(function () {

            var R = document.documentElement,
                RM = matchMedia('(prefers-reduced-motion:reduce)').matches;

            function css(v) {
                return getComputedStyle(R).getPropertyValue(v).trim();
            }

            document.getElementById('yr').textContent = new Date().getFullYear();

            /* =========================================
               THEME TOGGLE
            ========================================== */

            document.getElementById('theme').onclick = function () {
                var d = R.getAttribute('data-theme')
                    ? R.getAttribute('data-theme') === 'dark'
                    : matchMedia('(prefers-color-scheme:dark)').matches;

                R.setAttribute('data-theme', d ? 'light' : 'dark');
            };

            /* =========================================
               COPY EMAIL
            ========================================== */

            var cp = document.getElementById('cp');

            cp.onclick = function () {
                var t = document.getElementById('mail').textContent;

                try {
                    navigator.clipboard.writeText(t);
                } catch (e) {}

                cp.textContent = 'Copied';

                setTimeout(function () {
                    cp.textContent = 'Copy email';
                }, 1800);
            };

            /* =========================================
               DECRYPT-STYLE NAME REVEAL
            ========================================== */

            function scr(el, txt, dl) {
                if (RM) {
                    el.textContent = txt;
                    return;
                }

                var c = '█▓▒░<>/\\|#$%&01',
                    t0 = null,
                    D = 900;

                setTimeout(function () {
                    requestAnimationFrame(function f(t) {
                        if (!t0) t0 = t;

                        var p = Math.min((t - t0) / D, 1),
                            o = '';

                        for (var i = 0; i < txt.length; i++)
                            o += (i / txt.length < p)
                                ? txt[i]
                                : c[Math.floor(Math.random() * c.length)];

                        el.textContent = o;

                        if (p < 1) requestAnimationFrame(f);
                    });
                }, dl);
            }

            scr(document.getElementById('n1'), 'Ayoub', 100);
            scr(document.getElementById('n2'), 'El-kiri', 500);

            /* =========================================
               ROLE TYPEWRITER
            ========================================== */

            var roles = [
                'offensive security learner',
                'penetration testing',
                'bug bounty hunter',
                'CTF player'
            ],
                ri = 0,
                ci = 0,
                del = false,
                re = document.getElementById('role');

            (function tick() {
                var w = roles[ri];

                if (RM) {
                    re.textContent = w;
                    return;
                }

                re.textContent = w.slice(0, ci);

                if (!del && ci < w.length) ci++;
                else if (!del) {
                    del = true;
                    return setTimeout(tick, 1400);
                }
                else if (ci > 0) ci--;
                else {
                    del = false;
                    ri = (ri + 1) % roles.length;
                }

                setTimeout(tick, del ? 35 : 70);
            })();

            /* =========================================
               SKILLS MATRIX
            ========================================== */

            var S = {
                'Attack': [
                    ['Nmap', 90],
                    ['Burp Suite', 76],
                    ['Metasploit', 64],
                    ['Kali Linux', 88]
                ],

                'Detect': [
                    ['Splunk', 72],
                    ['Microsoft Sentinel', 30],
                    ['Wazuh', 26],

                ],

                'Investigate': [
                    ['Wireshark', 90],
                    ['Volatility', 50],
                    ['VirusTotal', 84]
                ]
            };

            var mx = document.getElementById('mx');

            var CL = [
                '#7C6CFF',
                '#1FB6E8',
                '#FF5C7A',
                '#F5A524',
                '#2DC98A'
            ],
                k2 = 0;

            Object.keys(S).forEach(function (k) {
                var c = document.createElement('div');

                c.className = 'col';
                c.style.setProperty('--c', CL[k2++ % 5]);
                c.innerHTML = '<h3>' + k + '</h3>';

                S[k].forEach(function (x) {
                    var d = document.createElement('div');

                    d.className = 'cell';

                    d.innerHTML =
                        '<div class="nm">' +
                        '<span>' + x[0] + '</span>' +
                        '<b>' + x[1] + '%</b>' +
                        '</div>' +
                        '<div class="bar"><i data-w="' + x[1] + '"></i></div>';

                    c.appendChild(d);
                });

                mx.appendChild(c);
            });

            var bars = mx.querySelectorAll('.bar i');

            function fill() {
                bars.forEach(function (b) {
                    b.style.width = b.dataset.w + '%';
                });
            }

            if ('IntersectionObserver' in window && !RM) {
                new IntersectionObserver(function (e, o) {
                    if (e[0].isIntersecting) {
                        fill();
                        o.disconnect();
                    }
                }, {
                    threshold: .2
                }).observe(mx);
            } else {
                fill();
            }

            /* =========================================
               LIVE NETWORK CANVAS
            ========================================== */

            var cv = document.getElementById('net'),
                x = cv.getContext('2d'),
                W,
                H,
                N = [],
                m = {
                    x: -999,
                    y: -999
                },
                dpr = Math.min(devicePixelRatio || 1, 2);

            var ops = [
                '10.0.4.',
                '192.168.1.',
                '172.16.8.'
            ];

            var cves = [
                'CVE-2024-3094',
                'CVE-2023-4863',
                'CVE-2021-44228',
                'CVE-2024-6387'
            ];

            function size() {
                var r = cv.parentNode.getBoundingClientRect();

                W = r.width;
                H = r.height;

                cv.width = W * dpr;
                cv.height = H * dpr;

                x.setTransform(dpr, 0, 0, dpr, 0, 0);

                var n = Math.round(Math.min(90, W * H / 14000));

                N = [];

                for (var i = 0; i < n; i++)
                    N.push({
                        x: Math.random() * W,
                        y: Math.random() * H,
                        vx: (Math.random() - .5) * .35,
                        vy: (Math.random() - .5) * .35,
                        l: ops[i % 3] + (10 + Math.floor(Math.random() * 200)),
                        bad: i % 11 === 0,
                        c: cves[i % 4]
                    });
            }

            size();

            addEventListener('resize', size);

            cv.parentNode.addEventListener('pointermove', function (e) {
                var r = cv.getBoundingClientRect();

                m.x = e.clientX - r.left;
                m.y = e.clientY - r.top;
            });

            cv.parentNode.addEventListener('pointerleave', function () {
                m.x = m.y = -999;
            });

            function draw() {
                var ac = css('--accent'),
                    al = css('--alert'),
                    mu = css('--muted'),
                    ln = css('--line');

                x.clearRect(0, 0, W, H);

                N.forEach(function (p) {
                    if (!RM) {
                        p.x += p.vx;
                        p.y += p.vy;

                        if (p.x < 0 || p.x > W) p.vx *= -1;
                        if (p.y < 0 || p.y > H) p.vy *= -1;
                    }
                });

                for (var i = 0; i < N.length; i++) {
                    var a = N[i],
                        da = Math.hypot(a.x - m.x, a.y - m.y);

                    for (var j = i + 1; j < N.length; j++) {
                        var b = N[j],
                            d = Math.hypot(a.x - b.x, a.y - b.y);

                        if (d < 130) {
                            var hot = da < 170 &&
                                Math.hypot(b.x - m.x, b.y - m.y) < 170;

                            x.strokeStyle = hot ? ac : ln;
                            x.globalAlpha = hot ? .9 : (1 - d / 130) * .9;
                            x.lineWidth = hot ? 1.3 : 1;

                            x.beginPath();
                            x.moveTo(a.x, a.y);
                            x.lineTo(b.x, b.y);
                            x.stroke();
                        }
                    }
                }

                x.globalAlpha = 1;
                x.font = '11px JetBrains Mono, monospace';

                N.forEach(function (p) {
                    var d = Math.hypot(p.x - m.x, p.y - m.y),
                        on = d < 120;

                    x.fillStyle = p.bad && on ? al : (on ? ac : mu);

                    x.beginPath();
                    x.arc(p.x, p.y, on ? 4 : p.bad ? 3 : 2.2, 0, 6.283);
                    x.fill();

                    if (on) {
                        x.fillStyle = p.bad ? al : ac;
                        x.fillText(p.bad ? p.c : p.l, p.x + 9, p.y - 7);
                    }
                });

                if (!RM) requestAnimationFrame(draw);
            }

            draw();

            if (RM) addEventListener('resize', draw);

        })();
