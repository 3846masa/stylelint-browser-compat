import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.inset-inline-start'] }, browserslist: 'chrome 86' }],
  reject: [
    {
      code: stripIndent`
        #id {
          inset-inline-start: auto(1px);
        }
      `,
      column: 23,
      endColumn: 32,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.inset-inline-start.auto',
        '"auto()" function specified as inset-inline-start',
        'Chrome 86',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset-inline-start',
      ),
    },
  ],
});
