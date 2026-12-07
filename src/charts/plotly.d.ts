declare module 'plotly.js-cartesian-dist-min' {
  import type * as Plotly from 'plotly.js'
  const plotly: Pick<typeof Plotly, 'react' | 'purge'>
  export default plotly
}
