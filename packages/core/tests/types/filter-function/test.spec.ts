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
        features: ['types'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { filter: blur(1px); }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 13,
      message: messages.rejected(
        'properties.filter',
        '"filter" property',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/filter',
        '',
      ),
    },
    {
      code: stripIndent`
        #id { filter: blur(1px); }
      `,
      line: 1,
      column: 15,
      endLine: 1,
      endColumn: 24,
      message: messages.rejected(
        'types.filter-function.blur',
        '"blur()" function',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/filter-function/blur',
        '',
      ),
    },
  ],
});
