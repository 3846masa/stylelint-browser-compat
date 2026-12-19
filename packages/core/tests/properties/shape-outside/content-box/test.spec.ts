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
        features: ['properties.shape-outside'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          shape-outside: content-box;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'properties.shape-outside.content-box',
        '"content-box" value specified as shape-outside',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/shape-outside',
      ),
    },
  ],
});
