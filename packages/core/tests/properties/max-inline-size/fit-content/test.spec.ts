import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.max-inline-size'] }, browserslist: 'chrome 56' }],
  reject: [
    {
      code: stripIndent`
        #id {
          max-inline-size: fit-content(1px);
        }
      `,
      column: 20,
      endColumn: 36,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.max-inline-size.fit-content_function',
        '"fit-content()" function specified as max-inline-size',
        'Chrome 56',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-inline-size',
      ),
    },
  ],
});
