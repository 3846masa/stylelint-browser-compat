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
        features: ['properties.stop-color'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          stop-color: currentColor;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.stop-color.currentColor',
        '"currentColor" value specified as stop-color',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stop-color',
      ),
    },
  ],
});
