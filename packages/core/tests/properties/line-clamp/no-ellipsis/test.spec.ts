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
        features: ['properties.line-clamp'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          line-clamp: no-ellipsis;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.line-clamp.no-ellipsis',
        '"no-ellipsis" value specified as line-clamp',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/line-clamp',
      ),
    },
  ],
});
