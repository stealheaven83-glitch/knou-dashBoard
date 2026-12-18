/* ── Chart.js 공통 설정 ── */
Chart.defaults.font.family =
  "'Pretendard', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
Chart.defaults.font.size = 12;
Chart.defaults.color = "#6b7280";
Chart.defaults.plugins.legend.display = false;
Chart.defaults.plugins.tooltip.backgroundColor = "#1e293b";
Chart.defaults.plugins.tooltip.titleFont = { weight: "600", size: 12 };
Chart.defaults.plugins.tooltip.bodyFont = { size: 12 };
Chart.defaults.plugins.tooltip.padding = 10;
Chart.defaults.plugins.tooltip.cornerRadius = 8;
Chart.defaults.plugins.tooltip.displayColors = false;

/* ── 차트 인스턴스 저장 ── */
var chartInstances = {};

/* ── 토글 데이터 (비교 모드: 데이터셋 2개) ── */
var toggleData = {
  chartCategory: {
    판매량: {
      data: [
        [486, 212, 138, 305, 174],
        [420, 190, 165, 260, 145],
      ],
      subtitle: "판매량 · 단위: 개",
      tooltipLabel: function (item) {
        return item.dataset.label + "  " + item.raw.toLocaleString() + "개";
      },
      yTicks: { stepSize: 100, callback: undefined },
      yMax: undefined,
    },
    매출: {
      data: [
        [215, 241, 538, 152, 88],
        [198, 205, 561, 119, 57],
      ],
      subtitle: "매출 · 단위: 만원",
      tooltipLabel: function (item) {
        return item.dataset.label + "  " + item.raw.toLocaleString() + "만원";
      },
      yTicks: {
        stepSize: undefined,
        callback: function (val) {
          return val + "만";
        },
      },
      yMax: undefined,
    },
  },
  chartPrice: {
    판매량: {
      data: [
        [750, 140, 20, 135, 12, 8],
        [630, 120, 15, 110, 10, 6],
      ],
      subtitle: "판매량 · 단위: 개 · 상품 판매가 기준",
      tooltipLabel: function (item) {
        return item.dataset.label + "  " + item.raw.toLocaleString() + "개";
      },
      yTicks: { stepSize: undefined, callback: undefined },
      yMax: undefined,
    },
    매출: {
      data: [
        [380, 182, 48, 527, 54, 44],
        [322, 84, 19, 868, 23, 24],
      ],
      subtitle: "매출 · 단위: 만원 · 상품 판매가 기준",
      tooltipLabel: function (item) {
        return item.dataset.label + "  " + item.raw.toLocaleString() + "만원";
      },
      yTicks: {
        stepSize: undefined,
        callback: function (val) {
          return val + "만";
        },
      },
      yMax: undefined,
    },
  },
};

/* ── 전월 점선 바 플러그인 ── */
var dashedBarPlugin = {
  id: "dashedBar",
  afterDatasetsDraw: function (chart) {
    var ctx2 = chart.ctx;
    chart.data.datasets.forEach(function (ds, dsIndex) {
      if (dsIndex === 0) return;
      var meta = chart.getDatasetMeta(dsIndex);
      meta.data.forEach(function (bar, i) {
        var props = bar.getProps(["x", "y", "width", "base"]);
        var x = props.x - props.width / 2;
        var y = props.y;
        var w = props.width;
        var h = props.base - props.y;
        if (h <= 0) return;
        ctx2.save();
        ctx2.clearRect(x, y, w, h);
        ctx2.fillStyle = "#f5f5f4";
        ctx2.beginPath();
        ctx2.roundRect(x, y, w, h, [4, 4, 0, 0]);
        ctx2.fill();
        ctx2.setLineDash([4, 3]);
        ctx2.strokeStyle = "#b8bcc2";
        ctx2.lineWidth = 1.5;
        ctx2.stroke();
        ctx2.restore();
      });
    });
  },
};

/* ── 그룹 바 라벨 플러그인 ── */
var groupedBarLabelsPlugin = {
  id: "groupedBarLabels",
  afterDatasetsDraw: function (chart) {
    var ctx2 = chart.ctx;
    chart.data.datasets.forEach(function (ds, dsIndex) {
      var meta = chart.getDatasetMeta(dsIndex);
      meta.data.forEach(function (bar, i) {
        ctx2.save();
        ctx2.font = "600 10px Pretendard, sans-serif";
        ctx2.fillStyle = dsIndex === 0 ? "#1e40af" : "#6b7280";
        ctx2.textAlign = "center";
        ctx2.fillText(ds.data[i], bar.x, bar.y - 5);
        ctx2.restore();
      });
    });
  },
};

/* ── 차트 생성 함수들 ── */
var chartBuilders = {
  chartDaily: function (ctx) {
    var gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, "rgba(59, 130, 246, 0.18)");
    gradient.addColorStop(1, "rgba(59, 130, 246, 0.01)");

    return new Chart(ctx, {
      type: "line",
      data: {
        labels: [
          "1",
          "2",
          "3",
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
          "16",
          "17",
          "18",
          "19",
          "20",
          "21",
          "22",
          "23",
          "24",
          "25",
          "26",
          "27",
          "28",
          "29",
          "30",
          "31",
        ],
        datasets: [
          {
            label: "2026.08",
            data: [
              310000, 345000, 280000, 390000, 420000, 450000, 460000, 480000,
              410000, 430000, 470000, 490000, 520000, 530000, 490000, 440000,
              560000, 580000, 610000, 540000, 500000, 590000, 650000, 456000,
              620000, 510000, 380000, 350000, 310000, 290000, 260000,
            ],
            borderColor: "#3b82f6",
            borderWidth: 2.5,
            backgroundColor: gradient,
            fill: true,
            tension: 0.3,
            pointRadius: 0,
            pointHoverRadius: 5,
            pointHoverBackgroundColor: "#3b82f6",
            pointHoverBorderColor: "#fff",
            pointHoverBorderWidth: 2,
          },
          {
            label: "2026.07 (전월)",
            data: [
              270000, 310000, 250000, 350000, 380000, 395000, 410000, 420000,
              370000, 390000, 400000, 450000, 470000, 480000, 445000, 400000,
              510000, 530000, 550000, 490000, 460000, 520000, 580000, 413000,
              570000, 465000, 340000, 310000, 280000, 250000, 230000,
            ],
            borderColor: "#9ca3af",
            borderWidth: 2,
            borderDash: [6, 4],
            backgroundColor: "transparent",
            fill: false,
            tension: 0.3,
            pointRadius: 0,
            pointHoverRadius: 4,
            pointHoverBackgroundColor: "#9ca3af",
            pointHoverBorderColor: "#fff",
            pointHoverBorderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 2,
        interaction: { intersect: false, mode: "index" },
        scales: {
          x: {
            grid: { display: false },
            ticks: {
              callback: function (val, i) {
                var day = i + 1;
                if (
                  day === 1 ||
                  day === 8 ||
                  day === 15 ||
                  day === 22 ||
                  day === 31
                )
                  return day + "일";
                return "";
              },
              maxRotation: 0,
            },
          },
          y: {
            beginAtZero: true,
            max: 800000,
            grid: { color: "#e5e7eb", drawBorder: false },
            ticks: {
              stepSize: 200000,
              callback: function (val) {
                if (val === 0) return "0";
                return val / 10000 + "만";
              },
            },
          },
        },
        plugins: {
          tooltip: {
            enabled: false,
            external: function (context) {
              var tooltipEl = document.getElementById("chartTooltipDaily");
              if (!tooltipEl) {
                tooltipEl = document.createElement("div");
                tooltipEl.id = "chartTooltipDaily";
                tooltipEl.className = "chart-tooltip";
                document.body.appendChild(tooltipEl);
              }

              var model = context.tooltip;
              if (model.opacity === 0) {
                tooltipEl.style.opacity = "0";
                return;
              }

              var items = model.dataPoints;
              if (!items || items.length === 0) return;

              var day = String(items[0].dataIndex + 1).padStart(2, "0");
              var curr = items[0].raw;
              var prev = items.length >= 2 ? items[1].raw : 0;

              var html =
                '<div class="ct-title">08.' + day + " / 07." + day + "</div>";
              html +=
                '<div class="ct-row">조회  ' +
                curr.toLocaleString() +
                "원</div>";
              if (items.length >= 2) {
                html +=
                  '<div class="ct-row">전월  ' +
                  prev.toLocaleString() +
                  "원</div>";
              }
              if (prev > 0) {
                var pct = (((curr - prev) / prev) * 100).toFixed(1);
                var isUp = pct >= 0;
                var sign = isUp ? "▲" : "▼";
                var cls = isUp ? "ct-up" : "ct-down";
                html +=
                  '<div class="ct-compare ' +
                  cls +
                  '">' +
                  sign +
                  " " +
                  Math.abs(pct) +
                  "% 전월대비</div>";
              }

              tooltipEl.innerHTML = html;
              tooltipEl.style.opacity = "1";

              var pos = context.chart.canvas.getBoundingClientRect();
              var left = pos.left + window.scrollX + model.caretX;
              var top = pos.top + window.scrollY + model.caretY;
              tooltipEl.style.left = left + "px";
              tooltipEl.style.top = top - 10 + "px";
              tooltipEl.style.transform = "translate(-50%, -100%)";
            },
          },
        },
      },
    });
  },

  chartCategory: function (ctx) {
    return new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["문구", "인형", "의류", "악세", "리빙"],
        datasets: [
          {
            label: "조회",
            data: [215, 241, 538, 152, 88],
            backgroundColor: "#257de0",
            borderRadius: 4,
            maxBarThickness: 32,
          },
          {
            label: "전월",
            data: [198, 205, 561, 119, 57],
            backgroundColor: "transparent",
            borderRadius: 4,
            maxBarThickness: 32,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 1.8,
        scales: {
          x: { grid: { display: false } },
          y: {
            beginAtZero: true,
            grid: { color: "#e5e7eb", drawBorder: false },
            ticks: {
              callback: function (val) {
                return val + "만";
              },
            },
          },
        },
        plugins: {
          tooltip: {
            enabled: false,
            external: function (context) {
              var el = document.getElementById("chartTooltipCat");
              if (!el) {
                el = document.createElement("div");
                el.id = "chartTooltipCat";
                el.className = "chart-tooltip";
                document.body.appendChild(el);
              }
              var model = context.tooltip;
              if (model.opacity === 0) { el.style.opacity = "0"; return; }
              var items = model.dataPoints;
              if (!items || !items.length) return;

              var idx = items[0].dataIndex;
              var label = items[0].label;
              var curr = context.chart.data.datasets[0].data[idx];
              var prev = context.chart.data.datasets[1].data[idx];

              var html = '<div class="ct-title">' + label + "</div>";
              html += '<div class="ct-row">조회  ' + curr.toLocaleString() + "</div>";
              html += '<div class="ct-row">전월  ' + prev.toLocaleString() + "</div>";
              if (prev > 0) {
                var pct = (((curr - prev) / prev) * 100).toFixed(1);
                var isUp = pct >= 0;
                var arrow = isUp ? "▲" : "▼";
                var cls = isUp ? "ct-up" : "ct-down";
                html += '<div class="ct-compare ' + cls + '">' + arrow + " " + Math.abs(pct) + "% 전월대비</div>";
              }

              el.innerHTML = html;
              el.style.opacity = "1";
              var pos = context.chart.canvas.getBoundingClientRect();
              el.style.left = pos.left + window.scrollX + model.caretX + "px";
              el.style.top = pos.top + window.scrollY + model.caretY - 10 + "px";
              el.style.transform = "translate(-50%, -100%)";
            },
          },
        },
      },
      plugins: [dashedBarPlugin, groupedBarLabelsPlugin],
    });
  },

  chartPayment: function (ctx) {
    return new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["카드", "네이버페이", "카카오페이", "계좌이체", "가상계좌"],
        datasets: [
          {
            label: "조회",
            data: [4936000, 3085000, 2468000, 1234000, 617000],
            backgroundColor: "#ffb347",
            borderRadius: 4,
            maxBarThickness: 32,
          },
          {
            label: "전월",
            data: [4790000, 2737200, 2166900, 1140500, 570200],
            backgroundColor: "transparent",
            borderRadius: 4,
            maxBarThickness: 32,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 1.8,
        scales: {
          x: { grid: { display: false } },
          y: {
            beginAtZero: true,
            grid: { color: "#e5e7eb", drawBorder: false },
            ticks: {
              callback: function (val) {
                if (val === 0) return "0";
                return val / 10000 + "만";
              },
            },
          },
        },
        plugins: {
          tooltip: {
            enabled: false,
            external: function (context) {
              var el = document.getElementById("chartTooltipPay");
              if (!el) {
                el = document.createElement("div");
                el.id = "chartTooltipPay";
                el.className = "chart-tooltip";
                document.body.appendChild(el);
              }
              var model = context.tooltip;
              if (model.opacity === 0) {
                el.style.opacity = "0";
                return;
              }
              var items = model.dataPoints;
              if (!items || !items.length) return;

              var totals = [12340000, 11404800];
              var idx = items[0].dataIndex;
              var label = items[0].label;
              var curr = context.chart.data.datasets[0].data[idx];
              var prev = context.chart.data.datasets[1].data[idx];
              var currPct = ((curr / totals[0]) * 100).toFixed(1);
              var prevPct = ((prev / totals[1]) * 100).toFixed(1);
              var diff = (currPct - prevPct).toFixed(1);
              var isUp = diff >= 0;
              var cls = isUp ? "ct-up" : "ct-down";
              var arrow = isUp ? "▲" : "▼";

              var html = '<div class="ct-title">' + label + "</div>";
              html +=
                '<div class="ct-row">조회  ' +
                curr.toLocaleString() +
                "원</div>";
              html +=
                '<div class="ct-row">전월  ' +
                prev.toLocaleString() +
                "원</div>";
              html +=
                '<div class="ct-compare ' +
                cls +
                '">결제 비중  ' +
                prevPct +
                "% → " +
                currPct +
                "% (" +
                arrow +
                Math.abs(diff) +
                "%p)</div>";

              el.innerHTML = html;
              el.style.opacity = "1";
              var pos = context.chart.canvas.getBoundingClientRect();
              el.style.left = pos.left + window.scrollX + model.caretX + "px";
              el.style.top =
                pos.top + window.scrollY + model.caretY - 10 + "px";
              el.style.transform = "translate(-50%, -100%)";
            },
          },
        },
      },
      plugins: [
        dashedBarPlugin,
        {
          id: "payBarLabels",
          afterDatasetsDraw: function (chart) {
            var c = chart.ctx;
            chart.data.datasets.forEach(function (ds, dsIndex) {
              var meta = chart.getDatasetMeta(dsIndex);
              meta.data.forEach(function (bar, i) {
                c.save();
                c.font = "600 10px Pretendard, sans-serif";
                c.fillStyle = dsIndex === 0 ? "#1e40af" : "#6b7280";
                c.textAlign = "center";
                c.fillText(ds.data[i].toLocaleString(), bar.x, bar.y - 5);
                c.restore();
              });
            });
          },
        },
      ],
    });
  },

  chartPrice: function (ctx) {
    return new Chart(ctx, {
      type: "bar",
      data: {
        labels: [
          "1만원 미만",
          "1만원대",
          "2만원대",
          "3만원대",
          "4만원대",
          "5만원 이상",
        ],
        datasets: [
          {
            label: "조회",
            data: [380, 182, 48, 527, 54, 44],
            backgroundColor: "#00b894",
            borderRadius: 4,
            maxBarThickness: 32,
          },
          {
            label: "전월",
            data: [322, 84, 19, 868, 23, 24],
            backgroundColor: "transparent",
            borderRadius: 4,
            maxBarThickness: 32,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 1.8,
        scales: {
          x: { grid: { display: false } },
          y: {
            beginAtZero: true,
            grid: { color: "#e5e7eb", drawBorder: false },
            ticks: {
              callback: function (val) {
                return val + "만";
              },
            },
          },
        },
        plugins: {
          tooltip: {
            enabled: false,
            external: function (context) {
              var el = document.getElementById("chartTooltipPrice");
              if (!el) {
                el = document.createElement("div");
                el.id = "chartTooltipPrice";
                el.className = "chart-tooltip";
                document.body.appendChild(el);
              }
              var model = context.tooltip;
              if (model.opacity === 0) { el.style.opacity = "0"; return; }
              var items = model.dataPoints;
              if (!items || !items.length) return;

              var idx = items[0].dataIndex;
              var label = items[0].label;
              var curr = context.chart.data.datasets[0].data[idx];
              var prev = context.chart.data.datasets[1].data[idx];

              var html = '<div class="ct-title">' + label + "</div>";
              html += '<div class="ct-row">조회  ' + curr.toLocaleString() + "</div>";
              html += '<div class="ct-row">전월  ' + prev.toLocaleString() + "</div>";
              if (prev > 0) {
                var pct = (((curr - prev) / prev) * 100).toFixed(1);
                var isUp = pct >= 0;
                var arrow = isUp ? "▲" : "▼";
                var cls = isUp ? "ct-up" : "ct-down";
                html += '<div class="ct-compare ' + cls + '">' + arrow + " " + Math.abs(pct) + "% 전월대비</div>";
              }

              el.innerHTML = html;
              el.style.opacity = "1";
              var pos = context.chart.canvas.getBoundingClientRect();
              el.style.left = pos.left + window.scrollX + model.caretX + "px";
              el.style.top = pos.top + window.scrollY + model.caretY - 10 + "px";
              el.style.transform = "translate(-50%, -100%)";
            },
          },
        },
      },
      plugins: [dashedBarPlugin, groupedBarLabelsPlugin],
    });
  },
};

/* ── Intersection Observer: 스크롤 도달 시 차트 생성 + 카드 페이드인 ── */
(function () {
  var created = {};

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        var card = entry.target;
        card.classList.add("visible");

        var canvas = card.querySelector("canvas");
        if (canvas && chartBuilders[canvas.id] && !created[canvas.id]) {
          created[canvas.id] = true;
          chartInstances[canvas.id] = chartBuilders[canvas.id](
            canvas.getContext("2d"),
          );
        }

        observer.unobserve(card);
      });
    },
    { threshold: 0.15 },
  );

  document.querySelectorAll(".card[data-reveal]").forEach(function (card) {
    observer.observe(card);
  });
})();

/* ── 토글 버튼 이벤트 ── */
(function () {
  document.querySelectorAll(".chart-toggle").forEach(function (toggle) {
    var card = toggle.closest(".card");
    var canvas = card.querySelector("canvas");
    if (!canvas || !toggleData[canvas.id]) return;

    var chartId = canvas.id;
    var subtitle = card.querySelector(".chart-subtitle");

    toggle.querySelectorAll(".chart-toggle-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        toggle.querySelectorAll(".chart-toggle-btn").forEach(function (b) {
          b.classList.remove("active");
        });
        btn.classList.add("active");

        var mode = btn.textContent.trim();
        var cfg = toggleData[chartId][mode];
        var chart = chartInstances[chartId];
        if (!cfg || !chart) return;

        chart.data.datasets[0].data = cfg.data[0];
        chart.data.datasets[1].data = cfg.data[1];
        chart.options.scales.y.ticks.stepSize = cfg.yTicks.stepSize;
        chart.options.scales.y.ticks.callback = cfg.yTicks.callback;
        chart.options.scales.y.max = cfg.yMax;
        chart.options.plugins.tooltip.callbacks.label = cfg.tooltipLabel;
        chart.update();

        if (subtitle) subtitle.textContent = cfg.subtitle;
      });
    });
  });
})();
