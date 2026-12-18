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
        features: ['properties.margin'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          margin: anchor-size;
        }
      `,
      line: 2,
      column: 11,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.margin.anchor-size',
        '"anchor-size" value specified as margin',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin',
      ),
    },
  ],
});
