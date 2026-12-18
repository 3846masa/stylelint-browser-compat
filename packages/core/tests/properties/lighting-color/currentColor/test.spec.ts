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
        features: ['properties.lighting-color'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          lighting-color: currentColor;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.lighting-color.currentColor',
        '"currentColor" value specified as lighting-color',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/lighting-color',
      ),
    },
  ],
});
