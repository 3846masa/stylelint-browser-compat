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
        features: ['properties.text-decoration-color'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          text-decoration-color: currentColor;
        }
      `,
      line: 2,
      column: 26,
      endLine: 2,
      endColumn: 38,
      message: messages.rejected(
        'properties.text-decoration-color.currentColor',
        '"currentColor" value specified as text-decoration-color',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-color',
      ),
    },
  ],
});
