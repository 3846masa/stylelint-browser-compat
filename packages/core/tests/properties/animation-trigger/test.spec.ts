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
        #id { animation-trigger: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 24,
      message: messages.rejected(
        'properties.animation-trigger',
        '"animation-trigger" property',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-trigger',
      ),
    },
  ],
});
