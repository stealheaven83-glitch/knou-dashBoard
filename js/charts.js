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

/* ── 토글 데이터 ── */
var toggleData = {
  chartCategory: {
    판매량: {
      data: [486, 212, 138, 305, 174],
      subtitle: "판매량 · 단위: 개",
      tooltipLabel: function (item) {
        return "판매량  " + item.raw.toLocaleString() + "개";
      },
      yTicks: { stepSize: 100, callback: undefined },
      yMax: undefined,
      barLabel: function (v) {
        return v.toLocaleString();
      },
    },
    매출: {
      data: [1791500, 3390000, 3250000, 1788500, 2120000],
      subtitle: "매출 · 단위: 원",
      tooltipLabel: function (item) {
        return "매출  " + item.raw.toLocaleString() + "원";
      },
      yTicks: {
        stepSize: 1000000,
        callback: function (val) {
          return val === 0 ? "0" : val / 10000 + "만원";
        },
      },
      yMax: undefined,
      barLabel: function (v) {
        return v.toLocaleString();
      },
    },
  },
  chartPrice: {
    판매량: {
      data: [750, 140, 20, 135, 12, 8],
      subtitle: "판매량 · 단위: 개 · 상품 판매가 기준",
      tooltipLabel: function (item) {
        return "판매량  " + item.raw.toLocaleString() + "개";
      },
      yTicks: { callback: undefined },
      yMax: undefined,
      barLabel: function (v) {
        return v.toLocaleString();
      },
    },
    매출: {
      data: [3750000, 2100000, 500000, 4725000, 540000, 725000],
      subtitle: "매출 · 단위: 원 · 상품 판매가 기준",
      tooltipLabel: function (item) {
        return "매출  " + item.raw.toLocaleString() + "원";
      },
      yTicks: {
        stepSize: 1000000,
        callback: function (val) {
          return val === 0 ? "0" : val / 10000 + "만원";
        },
      },
      yMax: undefined,
      barLabel: function (v) {
        return v.toLocaleString();
      },
    },
  },
};

/* ── 차트 생성 함수들 ── */
var chartBuilders = {
  chartDaily: function (ctx) {
    var orderCounts = [
      12, 15, 10, 18, 20, 22, 21, 23,
      19, 20, 22, 24, 25, 26, 23, 21,
      27, 28, 30, 26, 24, 28, 32, 22,
      30, 25, 17, 15, 12, 11, 10,
    ];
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
            data: [
              310000, 345000, 280000, 390000, 420000, 450000, 460000, 480000,
              410000, 430000, 470000, 490000, 520000, 530000, 490000, 440000,
              560000, 580000, 610000, 540000, 500000, 590000, 650000, 456000,
              620000, 510000, 380000, 350000, 310000, 290000, 260000,
            ],
            borderColor: "#257de0",
            borderWidth: 2.5,
            backgroundColor: function (context) {
              var chart = context.chart;
              var area = chart.chartArea;
              if (!area) return "rgba(37, 125, 224, 0.1)";
              var g = ctx.createLinearGradient(0, area.top, 0, area.bottom);
              g.addColorStop(0, "rgba(37, 125, 224, 0.28)");
              g.addColorStop(0.6, "rgba(37, 125, 224, 0.08)");
              g.addColorStop(1, "rgba(37, 125, 224, 0.01)");
              return g;
            },
            fill: true,
            tension: 0.3,
            pointRadius: 0,
            pointHoverRadius: 5,
            pointHoverBackgroundColor: "#257de0",
            pointHoverBorderColor: "#fff",
            pointHoverBorderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 2,
        animation: {
          duration: 1200,
          easing: "easeOutQuart",
        },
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
            callbacks: {
              title: function (items) {
                return (
                  "2026.08." + String(items[0].dataIndex + 1).padStart(2, "0")
                );
              },
              afterLabel: function (item) {
                return "주문건수  " + orderCounts[item.dataIndex].toLocaleString() + "건";
              },
              label: function (item) {
                return "매출  " + item.raw.toLocaleString() + "원";
              },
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
            data: [486, 212, 138, 305, 174],
            backgroundColor: "#257de0",
            borderRadius: 4,
            maxBarThickness: 36,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 1.8,
        animation: {
          duration: 1000,
          easing: "easeOutQuart",
          delay: function (context) {
            return context.dataIndex * 100;
          },
        },
        scales: {
          x: { grid: { display: false } },
          y: {
            beginAtZero: true,
            grid: { color: "#e5e7eb", drawBorder: false },
            ticks: { stepSize: 100 },
          },
        },
        plugins: {
          tooltip: {
            callbacks: {
              label: function (item) {
                return "판매량  " + item.raw.toLocaleString() + "개";
              },
            },
          },
          datalabels: false,
        },
      },
      plugins: [
        {
          id: "barLabels",
          afterDatasetsDraw: function (chart) {
            var ctx2 = chart.ctx;
            chart.data.datasets[0].data.forEach(function (value, i) {
              var meta = chart.getDatasetMeta(0).data[i];
              ctx2.save();
              ctx2.font = "600 11px Pretendard, sans-serif";
              ctx2.fillStyle = "#374151";
              ctx2.textAlign = "center";
              ctx2.fillText(value.toLocaleString(), meta.x, meta.y - 6);
              ctx2.restore();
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
            data: [750, 140, 20, 135, 12, 8],
            backgroundColor: "#00b894",
            borderRadius: 4,
            maxBarThickness: 36,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 1.8,
        animation: {
          duration: 1000,
          easing: "easeOutQuart",
          delay: function (context) {
            return context.dataIndex * 100;
          },
        },
        scales: {
          x: { grid: { display: false } },
          y: {
            beginAtZero: true,
            grid: { color: "#e5e7eb", drawBorder: false },
          },
        },
        plugins: {
          tooltip: {
            callbacks: {
              label: function (item) {
                return "판매량  " + item.raw.toLocaleString() + "개";
              },
            },
          },
        },
      },
      plugins: [
        {
          id: "priceBarLabels",
          afterDatasetsDraw: function (chart) {
            var ctx2 = chart.ctx;
            chart.data.datasets[0].data.forEach(function (value, i) {
              var meta = chart.getDatasetMeta(0).data[i];
              ctx2.save();
              ctx2.font = "600 11px Pretendard, sans-serif";
              ctx2.fillStyle = "#374151";
              ctx2.textAlign = "center";
              ctx2.fillText(value.toLocaleString(), meta.x, meta.y - 6);
              ctx2.restore();
            });
          },
        },
      ],
    });
  },

  chartPayment: function (ctx) {
    var total = 12340000;
    return new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["카드", "네이버페이", "카카오페이", "계좌이체", "가상계좌"],
        datasets: [
          {
            data: [4936000, 3085000, 2468000, 1234000, 617000],
            backgroundColor: "#ffb347",
            borderRadius: 4,
            maxBarThickness: 36,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 1.8,
        animation: {
          duration: 1000,
          easing: "easeOutQuart",
          delay: function (context) {
            return context.dataIndex * 100;
          },
        },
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
            callbacks: {
              label: function (item) {
                var pct = ((item.raw / total) * 100).toFixed(1);
                return item.raw.toLocaleString() + "원 (" + pct + "%)";
              },
            },
          },
        },
      },
      plugins: [
        {
          id: "payBarLabels",
          afterDatasetsDraw: function (chart) {
            var ctx2 = chart.ctx;
            chart.data.datasets[0].data.forEach(function (value, i) {
              var meta = chart.getDatasetMeta(0).data[i];
              ctx2.save();
              ctx2.font = "600 11px Pretendard, sans-serif";
              ctx2.fillStyle = "#374151";
              ctx2.textAlign = "center";
              ctx2.fillText(value.toLocaleString(), meta.x, meta.y - 6);
              ctx2.restore();
            });
          },
        },
      ],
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

        chart.data.datasets[0].data = cfg.data;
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
