let items = [];
let chart;

function addItem() {
  const name = document.getElementById("item").value;
  const price = parseFloat(document.getElementById("price").value);
  const qty = parseInt(document.getElementById("qty").value);

  if (!name || price <= 0 || qty <= 0) {
    alert("Enter valid data");
    return;
  }

  items.push({ name, price, qty });

  document.getElementById("item").value = "";
  document.getElementById("price").value = "";
  document.getElementById("qty").value = "";

  render();
}

function deleteItem(index) {
  items.splice(index, 1);
  render();
}

function render() {
  const list = document.getElementById("list");
  list.innerHTML = "";

  let total = 0;

  items.forEach((item, index) => {
    const itemTotal = item.price * item.qty;
    total += itemTotal;

    list.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>₹${item.price}</td>
        <td>${item.qty}</td>
        <td>₹${itemTotal}</td>
        <td>
          <button class="delete-btn" onclick="deleteItem(${index})">X</button>
        </td>
      </tr>
    `;
  });

  // TOTAL AT TOP
  document.getElementById("grandTotal").innerText = "Total: ₹" + total;

  updateChart();
}

function updateChart() {
  const labels = items.map(i => i.name);
  const data = items.map(i => i.price * i.qty);

  if (chart) chart.destroy();

  chart = new Chart(document.getElementById("chart"), {
    type: 'pie',
    data: {
      labels: labels,
      datasets: [{
        data: data,
        backgroundColor: [
          '#ff6384', '#36a2eb', '#ffcd56',
          '#4bc0c0', '#9966ff', '#ff9f40'
        ]
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'bottom'
        }
      }
    }
  });
}