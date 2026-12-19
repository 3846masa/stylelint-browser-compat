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
        features: ['properties.anchor-scope'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          anchor-scope: none;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.anchor-scope.none',
        '"none" value specified as anchor-scope',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/anchor-scope',
      ),
    },
  ],
});
