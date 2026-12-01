// theme switcher
const themeBtn = document.getElementById("themeToggle");
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-theme");
}

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    const lightOn = document.body.classList.contains("light-theme");
    localStorage.setItem("theme", lightOn ? "light" : "dark");
  });
}

// load and show data from structures.xml
const xmlBox = document.getElementById("xmlTableContainer");
const xmlMsg = document.getElementById("xmlStatus");

if (xmlBox && xmlMsg) {
  fetch("structures.xml")
    .then((res) => res.text())
    .then((str) => {
      const doc = new DOMParser().parseFromString(str, "application/xml");
      if (doc.querySelector("parsererror")) {
        xmlMsg.textContent = "Error parsing XML file.";
        return;
      }

      xmlMsg.textContent = "Loaded data from structures.xml";
      const list = doc.querySelectorAll("structure");
      let rows = "";

      for (const el of list) {
        const name = el.querySelector("name")?.textContent || "";
        const category = el.querySelector("category")?.textContent || "";
        const access = el.querySelector("accessTime")?.textContent || "";
        const opTime = el.querySelector("insertDeleteTime")?.textContent || "";
        const useCase = el.querySelector("useCase")?.textContent || "";

        rows += `<tr>
          <td>${name}</td>
          <td>${category}</td>
          <td>${access}</td>
          <td>${opTime}</td>
          <td>${useCase}</td>
        </tr>`;
      }

      xmlBox.innerHTML = `
        <table>
          <thead>
            <tr>
              <th>Structure</th>
              <th>Type</th>
              <th>Access</th>
              <th>Insert / Delete</th>
              <th>Use Case</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      `;
    })
    .catch(() => {
      xmlMsg.textContent = "Run with Live Server so XML can be fetched.";
    });
}

// array operations
const arrBox = document.getElementById("arrayVisual");
if (arrBox) {
  let nums = [10, 25, 40, 55];
  const valInput = document.getElementById("arrayValueInput");
  const idxInput = document.getElementById("arrayIndexInput");
  const msg = document.getElementById("arrayStatus");

  function drawArray(active = -1) {
    arrBox.innerHTML = "";
    if (!nums.length) {
      arrBox.textContent = "Array is empty";
      return;
    }

    nums.forEach((n, i) => {
      const div = document.createElement("div");
      div.className = i === active ? "node highlight" : "node";
      div.textContent = `[${i}] ${n}`;
      arrBox.appendChild(div);
    });
  }

  document.getElementById("arrayAppendBtn").addEventListener("click", () => {
    if (valInput.value.trim() === "") {
      msg.textContent = "Enter a number first.";
      return;
    }
    const n = Number(valInput.value);
    nums.push(n);
    valInput.value = "";
    drawArray(nums.length - 1);
    msg.textContent = `Added ${n} at the end.`;
  });

  document.getElementById("arrayInsertBtn").addEventListener("click", () => {
    const idx = Number(idxInput.value);
    if (valInput.value.trim() === "" || isNaN(idx) || idx < 0 || idx > nums.length) {
      msg.textContent = `Enter a value and index between 0 and ${nums.length}.`;
      return;
    }
    const n = Number(valInput.value);
    nums.splice(idx, 0, n);
    drawArray(idx);
    msg.textContent = `Inserted ${n} at index ${idx}.`;
  });

  document.getElementById("arraySearchBtn").addEventListener("click", () => {
    if (valInput.value.trim() === "") {
      msg.textContent = "Enter a number to search.";
      return;
    }
    const target = Number(valInput.value);
    const pos = nums.indexOf(target);
    if (pos !== -1) {
      drawArray(pos);
      msg.textContent = `Found ${target} at index ${pos}.`;
    } else {
      drawArray(-1);
      msg.textContent = `${target} not found.`;
    }
  });

  document.getElementById("arrayResetBtn").addEventListener("click", () => {
    nums = [10, 25, 40, 55];
    drawArray(-1);
    msg.textContent = "Reset to default values.";
  });

  drawArray();
}

// stack and queue
const stackBox = document.getElementById("stackVisual");
const queueBox = document.getElementById("queueVisual");

if (stackBox && queueBox) {
  const stack = ["main()", "readInput()"];
  const queue = ["Job_1", "Job_2"];
  const stackInput = document.getElementById("stackInput");
  const stackMsg = document.getElementById("stackStatus");
  const queueInput = document.getElementById("queueInput");
  const queueMsg = document.getElementById("queueStatus");

  function drawStack() {
    if (!stack.length) {
      stackBox.textContent = "Stack is empty";
      return;
    }
    stackBox.innerHTML = stack
      .map((item, idx) => {
        const topLabel = idx === stack.length - 1 ? " (TOP)" : "";
        const cls = idx === stack.length - 1 ? "node highlight" : "node";
        return `<div class="${cls}">${item}${topLabel}</div>`;
      })
      .join('<span class="arrow">-></span>');
  }

  function drawQueue() {
    if (!queue.length) {
      queueBox.textContent = "Queue is empty";
      return;
    }
    queueBox.innerHTML = queue
      .map((item, idx) => {
        let tag = "";
        if (idx === 0) tag = "[FRONT] ";
        else if (idx === queue.length - 1) tag = "[REAR] ";
        const cls = idx === 0 ? "node highlight" : "node";
        return `<div class="${cls}">${tag}${item}</div>`;
      })
      .join('<span class="arrow">-></span>');
  }

  document.getElementById("stackPushBtn").addEventListener("click", () => {
    const val = stackInput.value.trim();
    if (!val) {
      stackMsg.textContent = "Type something to push.";
      return;
    }
    stack.push(val);
    stackInput.value = "";
    drawStack();
    stackMsg.textContent = `Pushed "${val}".`;
  });

  document.getElementById("stackPopBtn").addEventListener("click", () => {
    if (!stack.length) {
      stackMsg.textContent = "Stack is empty (underflow).";
      return;
    }
    const popped = stack.pop();
    drawStack();
    stackMsg.textContent = `Popped "${popped}".`;
  });

  document.getElementById("stackPeekBtn").addEventListener("click", () => {
    if (!stack.length) {
      stackMsg.textContent = "Stack is empty.";
      return;
    }
    stackMsg.textContent = `Top element: "${stack[stack.length - 1]}"`;
  });

  document.getElementById("queueEnqueueBtn").addEventListener("click", () => {
    const val = queueInput.value.trim();
    if (!val) {
      queueMsg.textContent = "Type something to enqueue.";
      return;
    }
    queue.push(val);
    queueInput.value = "";
    drawQueue();
    queueMsg.textContent = `Enqueued "${val}".`;
  });

  document.getElementById("queueDequeueBtn").addEventListener("click", () => {
    if (!queue.length) {
      queueMsg.textContent = "Queue is empty (underflow).";
      return;
    }
    const removed = queue.shift();
    drawQueue();
    queueMsg.textContent = `Dequeued "${removed}".`;
  });

  document.getElementById("queueFrontBtn").addEventListener("click", () => {
    if (!queue.length) {
      queueMsg.textContent = "Queue is empty.";
      return;
    }
    queueMsg.textContent = `Front element: "${queue[0]}"`;
  });

  drawStack();
  drawQueue();
}

// linked list visualizer
const llBox = document.getElementById("llVisual");
if (llBox) {
  let nodes = ["100", "200", "300"];
  const llInput = document.getElementById("llInput");
  const llMsg = document.getElementById("llStatus");

  function drawList(highlightPos = -1) {
    if (!nodes.length) {
      llBox.textContent = "HEAD -> NULL";
      return;
    }

    let html = "";
    nodes.forEach((val, i) => {
      const headText = i === 0 ? "HEAD: " : "";
      const cls = i === highlightPos ? "node highlight" : "node";
      html += `<div class="${cls}">${headText}${val}</div><span class="arrow">-></span>`;
    });
    llBox.innerHTML = html + "<strong>NULL</strong>";
  }

  document.getElementById("llInsertHeadBtn").addEventListener("click", () => {
    const val = llInput.value.trim();
    if (!val) {
      llMsg.textContent = "Enter a value first.";
      return;
    }
    nodes.unshift(val);
    llInput.value = "";
    drawList(0);
    llMsg.textContent = `Inserted "${val}" at head.`;
  });

  document.getElementById("llInsertTailBtn").addEventListener("click", () => {
    const val = llInput.value.trim();
    if (!val) {
      llMsg.textContent = "Enter a value first.";
      return;
    }
    nodes.push(val);
    llInput.value = "";
    drawList(nodes.length - 1);
    llMsg.textContent = `Inserted "${val}" at tail.`;
  });

  document.getElementById("llDeleteHeadBtn").addEventListener("click", () => {
    if (!nodes.length) {
      llMsg.textContent = "List is already empty.";
      return;
    }
    const del = nodes.shift();
    drawList(0);
    llMsg.textContent = `Removed "${del}" from head.`;
  });

  document.getElementById("llTraverseBtn").addEventListener("click", () => {
    if (!nodes.length) {
      llMsg.textContent = "List is empty.";
      return;
    }
    drawList(-1);
    llMsg.textContent = nodes.join(" -> ") + " -> NULL";
  });

  drawList();
}

// quiz form validation + score check
const quizForm = document.getElementById("dsaQuizForm");
if (quizForm) {
  quizForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameField = document.getElementById("studentName");
    const nameErr = document.getElementById("nameError");
    const result = document.getElementById("quizResult");
    const student = nameField.value.trim();

    nameErr.textContent = "";
    result.textContent = "";

    if (student.length < 2) {
      nameErr.textContent = "Please enter your name.";
      return;
    }

    const ans1 = document.getElementById("q1").value;
    const ans2 = document.getElementById("q2").value;
    const ans3 = document.getElementById("q3").value;

    if (!ans1 || !ans2 || !ans3) {
      result.textContent = "Please answer all questions.";
      return;
    }

    let score = 0;
    if (ans1 === "LIFO") score++;
    if (ans2 === "O(1)") score++;
    if (ans3 === "Queue") score++;

    result.textContent = `${student}, your score is ${score}/3.`;
  });
}