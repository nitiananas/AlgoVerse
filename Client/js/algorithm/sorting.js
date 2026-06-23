function makeFrame(arr, states, cmps, swps) {
  return {
    array: [...arr],
    states: [...states],
    comparisons: cmps,
    swaps: swps,
  };
}
// bubble sort
function bubbleSort(input) {
  const arr = [...input];
  const frames = [];
  const n = arr.length;
  let cmps = 0,
    swps = 0;
  const sorted = new Array(n).fill(false);
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      const states = arr.map((_, k) => {
        if (sorted[k]) {
          return "sorted";
        } else if (k === j || k === j + 1) {
          return "comparing";
        } else {
          return "default";
        }
      });
      frames.push(makeFrame(arr, states, ++cmps, swps));

      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        const s2 = arr.map((_, k) => {
          if (sorted[k]) {
            return "sorted";
          } else if (k === j || k === j + 1) {
            return "comparing";
          } else {
            return "default";
          }
        });
        frames.push(makeFrame(arr, s2, cmps, ++swps));
      }
    }
    sorted[n - 1 - i] = true;
  }
  sorted[0] = true;
  frames.push(
    makeFrame(
      arr,
      arr.map(() => "sorted"),
      cmps,
      swps,
    ),
  );
  return frames;
}

// selection sort
function selectionSort(input) {
  const arr = [...input];
  const frames = [];
  const n = arr.length;
  let cmps = 0,
    swps = 0;
  const sorted = new Array(n).fill(false);

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      const states = arr.map((_, k) =>
        sorted[k]
          ? "sorted"
          : k === minIdx
            ? "swapping"
            : k === j
              ? "comparing"
              : "default",
      );
      frames.push(makeFrame(arr, states, ++cmps, swps));
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      swps++;
    }
    sorted[i] = true;
    frames.push(
      makeFrame(
        arr,
        arr.map((_, k) => (sorted[k] ? "sorted" : "default")),
        cmps,
        swps,
      ),
    );
  }
  sorted[n - 1] = true;
  frames.push(
    makeFrame(
      arr,
      arr.map(() => "sorted"),
      cmps,
      swps,
    ),
  );
  return frames;
}
// insertion sort
function insertionSort(input) {
  const arr = [...input];
  const frames = [];
  const n = arr.length;
  let cmps = 0,
    swps = 0;

  for (let i = 1; i < n; i++) {
    let j = i;
    while (j > 0) {
      const states = arr.map((_, k) =>
        k === j || k === j - 1 ? "comparing" : "default",
      );
      frames.push(makeFrame(arr, states, ++cmps, swps));
      if (arr[j] < arr[j - 1]) {
        [arr[j], arr[j - 1]] = [arr[j - 1], arr[j]];
        swps++;
        j--;
      } else break;
    }
  }
  frames.push(
    makeFrame(
      arr,
      arr.map(() => "sorted"),
      cmps,
      swps,
    ),
  );
  return frames;
}
// merge sort
function mergeSort(input) {
  const arr = [...input];
  const frames = [];
  let cmps = 0,
    swps = 0;

  function merge(a, lo, mid, hi) {
    const left = a.slice(lo, mid + 1);
    const right = a.slice(mid + 1, hi + 1);
    let i = 0,
      j = 0,
      k = lo;
    while (i < left.length && j < right.length) {
      const states = a.map((_, idx) =>
        idx === lo + i || idx === mid + 1 + j ? "comparing" : "default",
      );
      frames.push(makeFrame(a, states, ++cmps, swps));
      if (left[i] <= right[j]) {
        a[k++] = left[i++];
      } else {
        a[k++] = right[j++];
        swps++;
      }
    }
    while (i < left.length) a[k++] = left[i++];
    while (j < right.length) a[k++] = right[j++];
    frames.push(
      makeFrame(
        a,
        a.map(() => "default"),
        cmps,
        swps,
      ),
    );
  }

  function sort(a, lo, hi) {
    if (lo >= hi) return;
    const mid = Math.floor((lo + hi) / 2);
    sort(a, lo, mid);
    sort(a, mid + 1, hi);
    merge(a, lo, mid, hi);
  }

  sort(arr, 0, arr.length - 1);
  frames.push(
    makeFrame(
      arr,
      arr.map(() => "sorted"),
      cmps,
      swps,
    ),
  );
  return frames;
}
// quick sort
function quickSort(input) {
  const arr = [...input];
  const frames = [];
  let cmps = 0, swps = 0;

  function partition(a, lo, hi) {
    const pivot = a[hi];
    let i = lo - 1;
    for (let j = lo; j < hi; j++) {
      const states = a.map((_, k) =>
        k === hi ? 'swapping'
        : k === j ? 'comparing' : 'default'
      );
      frames.push(makeFrame(a, states, ++cmps, swps));
      if (a[j] <= pivot) {
        i++;
        [a[i], a[j]] = [a[j], a[i]];
        swps++;
      }
    }
    [a[i+1], a[hi]] = [a[hi], a[i+1]];
    swps++;
    return i + 1;
  }

  function sort(a, lo, hi) {
    if (lo >= hi) return;
    const p = partition(a, lo, hi);
    sort(a, lo, p-1);
    sort(a, p+1, hi);
  }

  sort(arr, 0, arr.length - 1);
  frames.push(makeFrame(arr, arr.map(() => 'sorted'), cmps, swps));
  return frames;
}
// heap sort
function heapSort(input) {
  const arr = [...input];
  const frames = [];
  const n = arr.length;
  let cmps = 0, swps = 0;

  function heapify(a, size, root) {
    let largest = root;
    const l = 2*root+1, r = 2*root+2;
    frames.push(makeFrame(a,
      a.map((_, k) => k===root||k===l||k===r ? 'comparing' : 'default'),
      ++cmps, swps));
    if (l < size && a[l] > a[largest]) largest = l;
    if (r < size && a[r] > a[largest]) largest = r;
    if (largest !== root) {
      [a[root], a[largest]] = [a[largest], a[root]];
      swps++;
      frames.push(
        makeFrame(
          a,
          a.map((_, k) =>
            k === root || k === largest ? "swapping" : "default",
          ),
          cmps,
          swps,
        ),
      );
      heapify(a, size, largest);
    }
  }

  for (let i = Math.floor(n/2)-1; i >= 0; i--) heapify(arr, n, i);
  for (let i = n-1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    swps++;
    heapify(arr, i, 0);
  }
  frames.push(makeFrame(arr, arr.map(() => 'sorted'), cmps, swps));
  return frames;
}

// EXPORT MAP 
const SORTERS = {
  bubble: bubbleSort,
  selection: selectionSort,
  insertion: insertionSort,
  merge: mergeSort,
  quick: quickSort,
  heap: heapSort,
};