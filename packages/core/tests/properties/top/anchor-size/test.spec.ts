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
        features: ['properties.top'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          top: anchor-size;
        }
      `,
      line: 2,
      column: 8,
      endLine: 2,
      endColumn: 19,
      message: messages.rejected(
        'properties.top.anchor-size',
        '"anchor-size" value specified as top',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/top',
      ),
    },
  ],
});
