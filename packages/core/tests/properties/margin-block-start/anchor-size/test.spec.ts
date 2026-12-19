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
        features: ['properties.margin-block-start'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          margin-block-start: anchor-size;
        }
      `,
      line: 2,
      column: 23,
      endLine: 2,
      endColumn: 34,
      message: messages.rejected(
        'properties.margin-block-start.anchor-size',
        '"anchor-size" value specified as margin-block-start',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-block-start',
      ),
    },
  ],
});
