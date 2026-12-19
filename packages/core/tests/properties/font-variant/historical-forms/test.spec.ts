import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 110' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-variant: historical-forms;
        }
      `,
      column: 17,
      endColumn: 33,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-variant.historical-forms',
        '"historical-forms" value specified as font-variant',
        'Chrome 110',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant',
      ),
    },
  ],
});
