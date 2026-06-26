Component({
  properties: {
    season: {
      type: String,
      value: 'spring'
    },
    seasonName: {
      type: String,
      value: '春'
    },
    termName: {
      type: String,
      value: ''
    },
    termPinyin: {
      type: String,
      value: ''
    },
    termDate: {
      type: String,
      value: ''
    },
    phenology: {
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
