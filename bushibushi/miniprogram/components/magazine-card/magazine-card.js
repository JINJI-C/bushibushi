Component({
  properties: {
    image: {
      type: String,
      value: ''
    },
    title: {
      type: String,
      value: ''
    },
    subtitle: {
      type: String,
      value: ''
    },
    description: {
      type: String,
      value: ''
    },
    badge: {
      type: String,
      value: ''
    },
    tags: {
      type: Array,
      value: []
    },
    meta: {
      type: String,
      value: ''
    },
    layout: {
      type: String,
      value: 'horizontal'
    },
    hover: {
      type: Boolean,
      value: true
    }
  },

  methods: {
    onTap() {
      this.triggerEvent('tap', {}, {});
    }
  }
});
