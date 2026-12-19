/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { view-transition-scope: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 28,
      message: messages.rejected(
        'properties.view-transition-scope',
        '"view-transition-scope" property',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/view-transition-scope',
      ),
    },
  ],
});
