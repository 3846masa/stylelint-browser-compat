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
          line-clamp: string;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.line-clamp.string',
        '"string" value specified as line-clamp',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/line-clamp',
      ),
    },
  ],
});
