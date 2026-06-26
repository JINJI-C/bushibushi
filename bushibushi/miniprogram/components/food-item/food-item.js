Component({
  properties: {
    image: {
      type: String,
      value: ''
    },
    name: {
      type: String,
      value: ''
    },
    pinyin: {
      type: String,
      value: ''
    },
    summary: {
      type: String,
      value: ''
    },
    tags: {
      type: Array,
      value: []
    }
  },

  methods: {
    onTap() {
      this.triggerEvent('tap', {}, {});
    }
  }
});
