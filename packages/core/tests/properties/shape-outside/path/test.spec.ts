import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 148' }],
  reject: [
    {
      code: stripIndent`
        #id {
          shape-outside: path;
        }
      `,
      column: 18,
      endColumn: 22,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.shape-outside.path',
        '"path" value specified as shape-outside',
        'Chrome 148',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/basic-shape/path',
      ),
    },
  ],
});
