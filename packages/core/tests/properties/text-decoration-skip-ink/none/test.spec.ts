import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.text-decoration-skip-ink'] }, browserslist: 'chrome 63' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-decoration-skip-ink: none(1px);
        }
      `,
      column: 29,
      endColumn: 38,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-decoration-skip-ink.none',
        '"none()" function specified as text-decoration-skip-ink',
        'Chrome 63',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-skip-ink',
      ),
    },
  ],
});
