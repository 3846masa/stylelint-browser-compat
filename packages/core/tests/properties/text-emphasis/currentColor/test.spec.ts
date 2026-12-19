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
        features: ['properties.text-emphasis'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          text-emphasis: currentColor;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.text-emphasis.currentColor',
        '"currentColor" value specified as text-emphasis',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-emphasis',
      ),
    },
  ],
});
