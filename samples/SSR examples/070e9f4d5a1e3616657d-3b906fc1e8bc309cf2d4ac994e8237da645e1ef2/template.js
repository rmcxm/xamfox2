import React from 'react'

class Template extends React.Component {
  constructor (props) {
    super(props)
  }

  render () {
    const title = this.props.title
    const body_content = this.props.body_content
    return (
      <html lang='en'>
      <head>
      <meta charSet='utf-8' />
      <meta name='viewport' content='width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1'/>
      <link rel='stylesheet' href='style.css' />
      <title>{title}</title>
      </head>
      <body>
        <div id='app' dangerouslySetInnerHTML={{__html: body_content}} />
        <script src='main.js'></script>
       </body>
      </html>
    )
  }
}

Template.propTypes = {
  title: React.PropTypes.string,
  body_content: React.PropTypes.string
}

Template.defaultProps = {
  title: 'no title supplied',
  body_content: 'no content supplied'
}

export default Template
