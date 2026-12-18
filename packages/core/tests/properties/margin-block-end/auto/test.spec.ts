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
        features: ['properties.margin-block-end'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          margin-block-end: auto;
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.margin-block-end.auto',
        '"auto" value specified as margin-block-end',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-block-end',
      ),
    },
  ],
});
