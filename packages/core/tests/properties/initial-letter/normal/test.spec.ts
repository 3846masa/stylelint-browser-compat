import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.initial-letter'] }, browserslist: 'chrome 109' }],
  reject: [
    {
      code: stripIndent`
        #id {
          initial-letter: normal(1px);
        }
      `,
      column: 19,
      endColumn: 30,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.initial-letter.normal',
        '"normal()" function specified as initial-letter',
        'Chrome 109',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/initial-letter',
      ),
    },
  ],
});
