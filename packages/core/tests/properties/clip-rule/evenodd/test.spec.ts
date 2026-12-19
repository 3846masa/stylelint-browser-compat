import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.clip-rule'] }, browserslist: 'firefox 3' }],
  reject: [
    {
      code: stripIndent`
        #id {
          clip-rule: evenodd(1px);
        }
      `,
      column: 14,
      endColumn: 26,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.clip-rule.evenodd',
        '"evenodd()" function specified as clip-rule',
        'Firefox 3',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clip-rule',
      ),
    },
  ],
});
