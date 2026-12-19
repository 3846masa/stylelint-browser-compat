import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 90' }],
  reject: [
    {
      code: stripIndent`
        #id {
          list-style-type: ethiopic-abegede-ti-er;
        }
      `,
      column: 20,
      endColumn: 42,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.list-style-type.ethiopic-abegede-ti-er',
        '"ethiopic-abegede-ti-er" value specified as list-style-type',
        'Chrome 90',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style-type',
      ),
    },
  ],
});
