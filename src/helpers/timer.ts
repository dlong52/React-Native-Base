class Timer {
  private timer: ReturnType<typeof setTimeout> | null = null;

  debounce(func: () => void, time: number) {
    if (this.timer) {
      clearTimeout(this.timer);
    }

    this.timer = setTimeout(() => {
      this.timer = null;
      func();
    }, time);
  }

  clear() {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }
}

export default Timer;
