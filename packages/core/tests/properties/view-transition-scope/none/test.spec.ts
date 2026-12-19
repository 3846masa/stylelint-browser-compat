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
        features: ['properties.view-transition-scope'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          view-transition-scope: none;
        }
      `,
      line: 2,
      column: 26,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.view-transition-scope.none',
        '"none" value specified as view-transition-scope',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/view-transition-scope',
      ),
    },
  ],
});
