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
        features: ['properties.resize'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          resize: horizontal;
        }
      `,
      line: 2,
      column: 11,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.resize.horizontal',
        '"horizontal" value specified as resize',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/resize',
      ),
    },
  ],
});
