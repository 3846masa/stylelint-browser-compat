/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['types', 'types.calc'],
      },
      browserslist: 'android 4.4',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { background-image: linear-gradient(red calc(10%), blue); }
      `,
      line: 1,
      column: 45,
      endLine: 1,
      endColumn: 54,
      message: messages.rejected(
        'types.calc.gradient_color_stops',
        'calc() in gradient color stops',
        'Android Webview 4.4. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/calc',
        '',
      ),
    },
  ],
});
