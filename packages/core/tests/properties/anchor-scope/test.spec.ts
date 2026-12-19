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
        #id { anchor-scope: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 19,
      message: messages.rejected(
        'properties.anchor-scope',
        '"anchor-scope" property',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/anchor-scope',
      ),
    },
  ],
});
