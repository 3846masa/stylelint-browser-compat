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
        features: ['properties.justify-items'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          justify-items: flex-start;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.justify-items.flex-start',
        '"flex-start" value specified as justify-items',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-items',
      ),
    },
  ],
});
